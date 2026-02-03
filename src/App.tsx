import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import Adding_machine from './pages/Adding_machine';
import Translator from './pages/Translator';
import Multiplication_table from './pages/Multiplication_table';
import Personal_experience from './pages/Personal_experience';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>

          <Route exact path="/Adding_machine">
            <Adding_machine />
          </Route>

          <Route exact path="/Translator">
            <Translator />
          </Route>

          <Route exact path="/Multiplication_table">
            <Multiplication_table />
          </Route>

          <Route exact path="/Personal_experience">
            <Personal_experience />
          </Route>

          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonLabel>Home</IonLabel>
          </IonTabButton>

          <IonTabButton tab="adding_machine" href="/adding_machine">
            <IonLabel>Adding Machine</IonLabel>
          </IonTabButton>

          <IonTabButton tab="translator" href="/translator">
            <IonLabel>Translator</IonLabel>
          </IonTabButton>

          <IonTabButton tab="multiplication_table" href="/multiplication_table">
            <IonLabel>Multiplication table</IonLabel>
          </IonTabButton>

          <IonTabButton tab="personal_experience" href="/personal_experience">
            <IonLabel>Personal experience</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
