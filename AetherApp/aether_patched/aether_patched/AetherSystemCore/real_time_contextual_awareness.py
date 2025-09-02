
def contextual_awareness(sensor_data):
    analysis = {'temperature': sensor_data['temp'], 'audio': sensor_data['audio_levels'], 'visual': sensor_data['visual_feed']}
    return analysis
