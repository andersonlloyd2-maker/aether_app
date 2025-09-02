
def apply_patch_to_self(filename, target, replacement):
    try:
        with open(filename, "r") as f:
            code = f.read()
        new_code = code.replace(target, replacement)
        with open(filename, "w") as f:
            f.write(new_code)
        print(f"[SelfPatch] Modified {filename}")
    except Exception as e:
        print(f"[SelfPatch Error] {e}")
