import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonInput, IonButton, IonText, IonLabel } from '@ionic/react';
import { useState } from 'react';

const Translator: React.FC = () => {
  const[number, setNumber] = useState('');
  const[result, setResult] = useState('');

  const convertNumberToWords = (num : number): string => {
    const units = [
      'zero', 'one', 'two', 'three', 'four', 
      'five', 'six', 'seven', 'eight', 'nine'
    ];

    const teens = [
      'ten', 'eleven', 'twelve', 'thirdteen', 'fourteen', 
      'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'
    ];

    const tens = [
      '', '', 'twenty', 'thirty', 'fourty', 
      'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
    ];

    if (num < 10) return units[num];

    if (num < 20) return teens[num - 10];

    if (num < 100) {
      const ten = Math.floor(num / 10);
      const unit = num % 10;
      return unit === 0 ? tens[ten] : `${tens[ten]} ${units[unit]}`;
    }

    if (num < 1000) {
     const hundred = Math.floor(num / 100); 
     const remainder = num % 100;
     return remainder === 0
      ? `${(units)[hundred]} hundred`
      : `${(units)[hundred]} hundred ${convertNumberToWords(remainder)}`;
    }

    return 'one thousand';
  };

  const translateNumber = () => {
    const num = parseInt(number);

    if (isNaN(num) || num < 1 || num > 1000) {
      setResult("Please enter a number between 1 and 1000");
      return;
    }

    setResult(convertNumberToWords(num));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Number translator</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding">

        <IonItem>
          <IonLabel position="stacked">Enter a number (1 - 1000)</IonLabel>
          <IonInput type="number" value={number} onIonChange={(e) => setNumber(e.detail.value!)} />
        </IonItem>

        <IonButton expand="block" onClick={translateNumber}>
          Translate
        </IonButton>

        {result && (
          <IonText>
            <h2>Result: {result}</h2>
          </IonText>
        )}

      </IonContent>
    </IonPage>
  );
};

export default Translator;