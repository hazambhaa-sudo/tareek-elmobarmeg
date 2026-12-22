from pathlib import Path

import joblib
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def main():
    dataset = load_iris()
    x_train, x_test, y_train, y_test = train_test_split(
        dataset.data,
        dataset.target,
        test_size=0.25,
        random_state=42,
        stratify=dataset.target,
    )

    model = make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=1000),
    )
    model.fit(x_train, y_train)
    predictions = model.predict(x_test)

    print(f"Accuracy: {accuracy_score(y_test, predictions):.3f}")
    print("Classification report:")
    print(
        classification_report(
            y_test,
            predictions,
            target_names=dataset.target_names,
            zero_division=0,
        )
    )
    print("Confusion matrix:")
    print(confusion_matrix(y_test, predictions))

    output = Path(__file__).with_name("iris_model.joblib")
    joblib.dump(
        {
            "model": model,
            "target_names": dataset.target_names.tolist(),
            "feature_names": dataset.feature_names,
        },
        output,
    )
    print(f"Saved model to {output}")


if __name__ == "__main__":
    main()
