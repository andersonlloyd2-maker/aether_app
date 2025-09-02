
import shutil
def clone_backup(source_dir, target_dir):
    try:
        shutil.copytree(source_dir, target_dir)
        print(f"✅ Backup node cloned to: {target_dir}")
    except Exception as e:
        print("❌ Backup failed:", e)
