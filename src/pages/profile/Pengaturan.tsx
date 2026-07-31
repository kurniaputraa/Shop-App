import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonItem,
  IonList,
  IonLabel,
  IonIcon,
  IonButton,
} from "@ionic/react";

import { Setting } from "../../data/setting";
import { useHistory } from "react-router-dom";

const Pengaturan: React.FC = () => {
  const history = useHistory();
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <div className="flex items-center gap-2 px-3 py-2">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/profile" />
            </IonButtons>
            <IonTitle className="font-bold text-black">Pengaturan</IonTitle>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {Setting.map((item) => (
            <IonItem
              key={item.label}
              button
              onClick={() => history.push(item.route)}
              className="cursor-pointer"
            >
              <IonIcon icon={item.icon} />
              <IonLabel className="ms-3">{item.label}</IonLabel>
              <IonIcon icon={item.icons} />
            </IonItem>
          ))}
        </IonList>
        <div className="border-t border-gray-300 mt-20"></div>
        <IonButton
          shape="round"
          fill="outline"
          color="danger"
          className="flex items-center p-10"
        >
          Ganti Akun / Keluar
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Pengaturan;
