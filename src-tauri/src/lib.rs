use serde_json::Value;

#[tauri::command]
async fn ollama_chat(base_url: String, payload: Value) -> Result<String, String> {
    let clean_url = base_url.trim_end_matches('/');
    let endpoint = format!("{}/api/chat", clean_url);

    let client = reqwest::Client::new();
    let res = client
        .post(&endpoint)
        .json(&payload)
        .send()
        .await
        .map_err(|e| format!("Errore di rete verso Ollama ({}): {}", endpoint, e))?;

    let status = res.status();
    let body_text = res
        .text()
        .await
        .map_err(|e| format!("Errore lettura risposta Ollama: {}", e))?;

    if !status.is_success() {
        return Err(format!("Ollama HTTP {}: {}", status, body_text));
    }

    let json: Value = serde_json::from_str(&body_text)
        .map_err(|e| format!("JSON non valido da Ollama: {}", e))?;

    let content = json["message"]["content"]
        .as_str()
        .unwrap_or("")
        .to_string();

    Ok(content)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![ollama_chat])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}