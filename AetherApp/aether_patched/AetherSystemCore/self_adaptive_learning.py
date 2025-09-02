
import numpy as np

def adaptive_learning(data):
    model_state = np.mean(data)
    adaptation_rate = np.var(data) / (1 + np.mean(data))
    return {'state': model_state, 'rate': adaptation_rate}
