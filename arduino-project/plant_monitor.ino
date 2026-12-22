const int sensorPin = A0;
const int alertPin = LED_BUILTIN;
const int threshold = 550;
const unsigned long sampleInterval = 500;

unsigned long lastSample = 0;

void setup() {
  pinMode(alertPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  if (now - lastSample < sampleInterval) {
    return;
  }
  lastSample = now;

  const int reading = analogRead(sensorPin);
  const bool needsAttention = reading > threshold;
  digitalWrite(alertPin, needsAttention ? HIGH : LOW);

  Serial.print("Sensor reading: ");
  Serial.print(reading);
  Serial.print(" | Alert: ");
  Serial.println(needsAttention ? "ON" : "OFF");
}
