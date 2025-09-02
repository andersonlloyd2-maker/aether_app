
import sklearn
def predictive_model(user_data):
    prediction = sklearn.linear_model.LogisticRegression().fit(user_data['X'], user_data['y'])
    return prediction.predict(user_data['X_new'])
