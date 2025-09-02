
def avatar_emotion_display(emotion_state):
    avatar_states = {'happy': 'smile_animation', 'sad': 'frown_animation', 'neutral': 'idle_animation'}
    return avatar_states.get(emotion_state, 'idle_animation')
