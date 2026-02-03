import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonInput, IonButton, IonText, IonLabel } from '@ionic/react';
import { useState } from 'react';

const Adding_machine: React.FC = () => {
  const [num1, setNum1] = useState<number | undefined>();
  const [num2, setNum2] = useState<number | undefined>();
  const [result, setResult] = useState<number | null>(null);

  const addNumbers = () => {
    if (num1 !== undefined && num2 !== undefined) {
      setResult(num1 + num2);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Adding Machine</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>

        <IonItem>
          <IonLabel position="stacked">First number</IonLabel>
          <IonInput type="number" onIonChange={(e) => setNum1(Number(e.detail.value))} />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Second number</IonLabel>
          <IonInput type="number" onIonChange={(e) => setNum2(Number(e.detail.value))} />
        </IonItem>

        <IonButton expand="block" onClick={addNumbers}>
          Result
        </IonButton>

        {result !== null && (
          <IonText>
            <h2>Result: {result}</h2>
          </IonText>
        )}

      </IonContent>
    </IonPage>
  );
};

export default Adding_machine;