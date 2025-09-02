
creator_sigil = {}

def assign_creator_sigil(name, sigil_phrase, dna_hash="n/a"):
    creator_sigil["creator"] = name
    creator_sigil["sigil"] = sigil_phrase
    creator_sigil["dna_hash"] = dna_hash
    return creator_sigil
