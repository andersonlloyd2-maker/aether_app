#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[tauri::command]
fn generate_reply(prompt: String) -> String {
    format!("You said: '{}'. Aether is evolving.", prompt)
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![generate_reply])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
