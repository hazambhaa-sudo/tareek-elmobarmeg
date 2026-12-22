from pathlib import Path

import joblib


def main():
    model_path = Path(__file__).with_name("iris_model.joblib")
    if not model_path.exists():
        raise SystemExit("Run train_model.py first to create the saved model.")

    bundle = joblib.load(model_path)
    measurements = [[5.1, 3.5, 1.4, 0.2]]
    prediction = int(bundle["model"].predict(measurements)[0])
    probabilities = bundle["model"].predict_proba(measurements)[0]

    print("Measurements:", measurements[0])
    print("Predicted class:", bundle["target_names"][prediction])
    print("Class probabilities:")
    for name, probability in zip(bundle["target_names"], probabilities):
        print(f"  {name}: {probability:.3f}")


if __name__ == "__main__":
    main()
