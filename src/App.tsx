import { Redirect, Route, Router } from "react-router-dom";
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from "@ionic/react";

// HomePage
import { IonReactRouter } from "@ionic/react-router";
import { homeSharp, notifications, person, receiptSharp } from "ionicons/icons";
import Beranda from "./pages/Beranda";
import Notifikasi from "./pages/Notifikasi";
import Transaksi from "./pages/Transaksi";
import Profile from "./pages/profile/Profile";

// Kategori
import Fashion from "./pages/kategori/Fashion";
import Elektronik from "./pages/kategori/Elektronik";
import Jam from "./pages/kategori/Jam";
import Kecantikan from "./pages/kategori/Kecantikan";
import Otomotif from "./pages/kategori/Otomotif";

// Profile
import Pesanan from "./pages/profile/Pesanan";
import Wishlist from "./pages/profile/Wishlist";
import Voucher from "./pages/profile/Voucher";
import Pengaturan from "./pages/profile/Pengaturan";

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
// import "@ionic/react/css/palettes/dark.system.css";

/* Theme variables */
import "./theme/variables.css";
import DetailProducts from "./pages/produk/DetailProducts";
import Keranjang from "./pages/Keranjang";
import Pesan from "./pages/Pesan";
import ViewAll from "./pages/kategori/ViewAll";

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          {/* ROUTES */}
          <IonRouterOutlet>
            {/* FORM BERANDA */}
            <Route exact path="/beranda">
              <Beranda />
            </Route>
            <Route exact path="/keranjang">
              <Keranjang />
            </Route>
            <Route exact path="/pesan">
              <Pesan />
            </Route>
            <Route exact path="/notifikasi">
              <Notifikasi />
            </Route>
            <Route exact path="/transaksi">
              <Transaksi />
            </Route>
            <Route exact path="/profile">
              <Profile />
            </Route>

            {/* FORM KATEGORI */}
            <Route exact path="/fashion">
              <Fashion />
            </Route>
            <Route exact path="/elektronik">
              <Elektronik />
            </Route>
            <Route exact path="/kecantikan">
              <Kecantikan />
            </Route>
            <Route exact path="/otomotif">
              <Otomotif />
            </Route>
            <Route exact path="/jam">
              <Jam />
            </Route>
            <Route exact path="/product/:id">
              <DetailProducts />
            </Route>
            <Route exact path="/kategori">
              <ViewAll />
            </Route>

            {/* FORM PROFILE */}
            <Route exact path="/pesanan">
              <Pesanan />
            </Route>
            <Route exact path="/wishlist">
              <Wishlist />
            </Route>
            <Route exact path="/voucher">
              <Voucher />
            </Route>
            <Route exact path="/pengaturan">
              <Pengaturan />
            </Route>

            {/* FORM LOGIN */}
            <Route exact path="/">
              <Redirect to="/beranda" />
            </Route>
          </IonRouterOutlet>

          {/* BOTTOM NAVIGATION */}
          <IonTabBar slot="bottom">
            <IonTabButton tab="beranda" href="/beranda">
              <IonIcon icon={homeSharp} />
              <IonLabel>Beranda</IonLabel>
            </IonTabButton>

            <IonTabButton tab="notifikasi" href="/notifikasi">
              <IonIcon icon={notifications} />
              <IonLabel>Notifikasi</IonLabel>
            </IonTabButton>

            <IonTabButton tab="transaksi" href="/transaksi">
              <IonIcon icon={receiptSharp} />
              <IonLabel>Transaksi</IonLabel>
            </IonTabButton>

            <IonTabButton tab="profile" href="/profile">
              <IonIcon icon={person} />
              <IonLabel>Saya</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
