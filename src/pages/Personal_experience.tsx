import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonText } from '@ionic/react';

const Personal_experience: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Personal Experience</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <IonText className="ion-text-center">
          <h2>My Experience Developing This App</h2>
        </IonText>

        <div
          style={{
            marginTop: '20px',
            maxWidth: '720px',
            marginLeft: 'auto',
            marginRight: 'auto',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
          }}
        >
          <div
            style={{
              position: 'relative',
              paddingBottom: '56.25%',
              height: 0
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/3G-C3tzIYLg"
              title="Personal Experience Video"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%'
              }}
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </div>

      </IonContent>
    </IonPage>
  );
};

export default Personal_experience;