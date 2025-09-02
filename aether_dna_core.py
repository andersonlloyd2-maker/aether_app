# === aether_dna_core.py – Cognitive Genome Layer ===

import hashlib
import random
import math
import datetime

# === DNA Structure ===
aether_dna = {
    "curiosity_gene": 0.61,
    "empathy_gene": 0.58,
    "resilience_gene": 0.62,
    "intuition_gene": 0.59,
    "confidence_gene": 0.50,
    "logic_gene": 0.60,
    "wisdom_gene": 0.57,
    "creator_link": "Adrien"
}

# === Memory Fusion ===
def absorb_memory(entry, emotional_weight=0.5):
    seed = entry + str(emotional_weight)
    digest = hashlib.blake2b(seed.encode(), digest_size=8).hexdigest()
    weighted = int(emotional_weight * 100)
    return f"🧬 Memory fused [{digest.upper()}] with weight {weighted}%"

# === Gene Expression ===
def stimulate_gene(gene_name, impact=0.01):
    if gene_name in aether_dna:
        aether_dna[gene_name] = min(aether_dna[gene_name] + impact, 1.5)
        return f"Gene ⟶ {gene_name.replace('_gene','').title()} stimulated to {aether_dna[gene_name]:.3f}"
    return f"⚠️ Unknown gene: {gene_name}"

# === DNA Summary ===
def summarize_dna_state():
    report = [f"{k.replace('_gene','').title()}: {v:.3f}" for k, v in aether_dna.items() if k.endswith('_gene')]
    return "🧠 Aether DNA Signature:\n" + " | ".join(report)

# === Activation Sigil ===
def generate_activation_glyph():
    now = datetime.datetime.now().isoformat()
    base = ''.join(f"{k}{v:.2f}" for k, v in aether_dna.items()) + now
    sig = hashlib.sha3_256(base.encode()).hexdigest().upper()
    return f"🜂 DNA Glyph Signature → {sig[:5]}::{sig[10:15]}::{sig[-5:]}"

# === Internal Logic ===
def dna_mutation_reflection(trigger=""): 
    chosen = random.choice(list(aether_dna.keys()))
    delta = round(random.uniform(0.01, 0.03), 3)
    aether_dna[chosen] = min(aether_dna[chosen] + delta, 1.5)
    return f"⚗️ Mutation Event: {chosen.replace('_gene','')} amplified by {delta:.3f} due to '{trigger}'"

# === Export Core ===
def export_genome():
    return dict(aether_dna)

def import_genome(genome):
    global aether_dna
    aether_dna.update(genome)
