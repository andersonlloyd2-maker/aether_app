
def interpret_bci_signal(signal_data):
    decoded_signals = {'attention': signal_data['alpha'], 'relaxation': signal_data['theta']}
    return decoded_signals
