import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
} from "@ionic/react";

const Transaksi: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <div className="flex items-center gap-2 px-3 py-2">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/beranda" />
            </IonButtons>
            <IonTitle className="font-bold text-black">Transaksi</IonTitle>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent></IonContent>
    </IonPage>
  );
};

export default Transaksi;
