import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonInput, IonButton, IonList, IonLabel } from '@ionic/react';
import { useState } from 'react';

const Multiplication_table: React.FC = () => {
  const [number, setNumber] = useState('');
  const [table, setTable] = useState<number[]>([]);

  const generateTable = () => {
    const num = parseInt(number);

    if (isNaN(num)) {
      setTable([]);
      return;
    }

    const results: number[] = [];
    for (let i = 1; i <= 13; i++) {
      results.push(num * i);
    }

    setTable(results);
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Multiplication table</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Enter a number</IonLabel>
          <IonInput type="number" value={number} onIonChange={(e) => setNumber(e.detail.value!)} />
        </IonItem>

        <IonButton expand="block" onClick={generateTable}>
          Generate table
        </IonButton>

        <IonList>
          {table.map((value, index) => (
            <IonItem key={index}>
              <IonLabel>
                {number} x {index + 1} = {value}
              </IonLabel>
            </IonItem>
          ))}
        </IonList>

      </IonContent>
    </IonPage>
  );
};

export default Multiplication_table;