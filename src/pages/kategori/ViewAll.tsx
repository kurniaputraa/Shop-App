import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonSearchbar,
  IonCard,
  IonRow,
  IonCol,
  IonGrid,
  IonCardSubtitle,
} from "@ionic/react";
import { categories } from "../../data/categories";

const ViewAll: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <div className="flex items-center gap-2 px-3 py-2">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/beranda" />
            </IonButtons>
            <IonTitle className="font-bold text-black">Kategori</IonTitle>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="flex items-center gap-2 px-3 pt-2">
          <IonSearchbar
            placeholder="Cari Kategori"
            className="flex-1 ion-searchbar"
          ></IonSearchbar>
        </div>
        <IonGrid>
          <IonRow className="ms-4 me-4">
            {categories.map((category) => (
              <IonCol key={category.id} size="6">
                <IonCard
                  routerLink={category.route}
                  button
                  className="m-2 rounded-2xl bg-gray-200 h-25 flex flex-col items-center justify-center"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-10 object-contain mb-3"
                  />

                  <IonCardSubtitle className="block w-full text-center font-bold ">
                    {category.name}
                  </IonCardSubtitle>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default ViewAll;
