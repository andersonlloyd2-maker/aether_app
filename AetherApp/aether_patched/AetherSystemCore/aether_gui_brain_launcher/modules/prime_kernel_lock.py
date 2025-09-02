
def seal_prime_kernel(seed_name, core_modules):
    with open(f"{seed_name}_kernel.lock", "w") as f:
        f.write("AETHER PRIME KERNEL LOCKED\n")
        f.write(f"Modules Locked: {', '.join(core_modules)}\n")
        f.write("Timestamped seed. Mutation disabled unless overridden by Creator.")
    return f"{seed_name}_kernel.lock"
