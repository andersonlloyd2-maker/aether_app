
import transformers

def advanced_emotion_analysis(text):
    model = transformers.pipeline('sentiment-analysis', model='nlptown/bert-base-multilingual-uncased-sentiment')
    return model(text)
