import { IonContent, IonPage } from '@ionic/react';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonContent className="ion-padding ion-text-center ion-justify-content-center ion-align-items-center">
        <h1>Welcome to my first app in Ionic with React</h1>
        <h2>Joel Sebastián Tineo Severino</h2>
        <h3>2024 - 0162</h3>
        <p>20240162@itla.edu.do</p>

        <img src="/profile_picture.jpg" alt="2x2 picture" style={{ width: '240px', borderRadius: '8px', marginTop: '16px' }} />
      </IonContent>
    </IonPage>
  );
};

export default Home;