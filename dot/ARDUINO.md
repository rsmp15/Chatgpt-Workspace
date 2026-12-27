# Arduino LM35 temperature monitor — project notes and reference sketch

## Known wiring and prior debugging
- Arduino analog A0: LM35 output (LM35 nominal 10 mV per °C).
- Digital pin 10: LED output, with suitable series resistor, and common ground.
- 16×2 I2C LCD uses LiquidCrystal_I2C, user specified address 0x27.
- Typical 5 V ADC assumption; actual reference/board and I2C address need hardware confirmation.
- Earlier Windows Arduino IDE errors: `LiquidCrystal_I2C.h: No such file or directory` despite ZIP/Library Manager attempts; later installed library expected begin(cols, rows, charsize). Two LiquidCrystal_I2C forks expose differing APIs. Use the exact installed library's examples. User's working target called `lcd.begin(16, 2)`; alternative forks use `lcd.init()`.
- Threshold was changed several times (20, 30, 40, 50 °C). Latest known older sketch used 40 °C; use whichever actual requirement applies.
- Avoid flicker: do not call lcd.clear() repeatedly. Overwrite fixed-width fields and refresh only meaningful changes; Serial at 9600 for debugging. Startup messages followed by continuously displayed temperature and indicator.
- This sketch is an independently readable reference based on the user's supplied notes, not a verified hardware run.

```cpp
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);

constexpr int tempPin = A0;
constexpr int ledPin = 10;
constexpr float tempThreshold = 40.0f;
constexpr float adcReference = 5.0f;
float lastDisplayed = -1000.0f;
bool lastAlarm = false;
bool first = true;

void setup() {
  pinMode(ledPin, OUTPUT);
  digitalWrite(ledPin, LOW);
  Serial.begin(9600);
  lcd.begin(16, 2); // For the library variant used in the earlier sketch.
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Machine Monitor ");
  lcd.setCursor(0, 1);
  lcd.print("Temp Sensor Ready");
  delay(2000);
  lcd.clear();
}

void loop() {
  const int adc = analogRead(tempPin);
  const float temperature = adc * adcReference * 100.0f / 1024.0f;
  const bool alarm = temperature >= tempThreshold;
  digitalWrite(ledPin, alarm ? HIGH : LOW);

  if (first || fabs(temperature - lastDisplayed) >= 0.1f) {
    lcd.setCursor(0, 0);
    lcd.print("Temp: ");
    lcd.print(temperature, 1);
    lcd.write(byte(223));
    lcd.print("C    ");
    lastDisplayed = temperature;
  }

  if (first || alarm != lastAlarm) {
    lcd.setCursor(0, 1);
    lcd.print(alarm ? "LED: ON         " : "LED: OFF        ");
    lastAlarm = alarm;
  }

  first = false;
  Serial.print("ADC: ");
  Serial.print(adc);
  Serial.print(" Temp C: ");
  Serial.println(temperature, 1);
  delay(250);
}
```

If the LCD is blank: verify power/ground, contrast potentiometer and I2C SDA/SCL pins, run an I2C scanner to verify address and choose the installed library API. If the compiler cannot find the header, verify the Arduino IDE sketchbook library directory and install an appropriate library through Library Manager; changing Windows PATH is generally not the fix. Do not include both incompatible LCD libraries in the same sketch.
