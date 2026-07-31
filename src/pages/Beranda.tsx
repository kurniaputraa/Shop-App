import {
  IonButton,
  IonCard,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonPage,
  IonRow,
  IonSearchbar,
  IonText,
  IonToolbar,
} from "@ionic/react";

import "../components/global.css";
import { useHistory } from "react-router-dom";
import products from "../data/products";

import {
  cartOutline,
  chatbubbleEllipsesOutline,
  chevronForwardSharp,
} from "ionicons/icons";

const Tab1: React.FC = () => {
  const history = useHistory();
  return (
    <IonPage>
      {/* HEADER */}
      <IonHeader>
        <IonToolbar>
          <div className="flex items-center gap-2 px-3 py-2">
            <IonSearchbar
              placeholder="Cari produk, brand, dll..."
              className="flex-1"
            />

            <IonButton onClick={() => history.push("/keranjang")} fill="clear">
              <IonIcon
                icon={cartOutline}
                className="text-2xl text-black cursor-pointer"
              />
            </IonButton>

            <IonButton onClick={() => history.push("/pesan")} fill="clear">
              <IonIcon
                icon={chatbubbleEllipsesOutline}
                className="text-2xl text-black"
              />
            </IonButton>
          </div>
        </IonToolbar>
      </IonHeader>

      {/* CONTENT */}
      <IonContent fullscreen className="bg-white">
        {/* PROMO CARD */}
        <IonCard className="mx-4 mt-4 rounded-3xl p-4 ion-card">
          <IonCardSubtitle className="text-white text-xl font-semibold">
            SPESIAL PROMO
          </IonCardSubtitle>

          <IonCardTitle className="text-white text-lg mt-2">
            Diskon hingga
          </IonCardTitle>

          <IonCardTitle className="text-white text-5xl font-bold mt-2">
            50%
          </IonCardTitle>

          <div className="flex items-center gap-2 mt-5 cursor-pointer">
            <IonText className="text-white text-lg font-semibold">
              Beli Sekarang
            </IonText>

            <IonIcon
              icon={chevronForwardSharp}
              className="text-white text-xl"
            />
          </div>
        </IonCard>

        {/* KATEGORI */}
        <IonGrid>
          <IonRow className="px-4 pt-4 flex items-center justify-between">
            <IonText className="text-2xl font-bold">Kategori</IonText>

            <IonText
              className="font-bold cursor-pointer"
              onClick={() => history.push("/kategori")}
            >
              Lihat semua
            </IonText>
          </IonRow>

          <IonRow
            onClick={() => {}}
            className="text-center grid grid-cols-5 gap-2 p-4"
          >
            <IonCol
              onClick={() => history.push("/fashion")}
              className="cursor-pointer"
            >
              <img
                src="/images/jas.png"
                alt="Fashion"
                className="w-12 h-12 mx-auto rounded-full object-cover"
              />

              <IonText className="text-sm">Fashion</IonText>
            </IonCol>

            <IonCol
              onClick={() => history.push("/elektronik")}
              className="cursor-pointer"
            >
              <img
                src="/images/elektronik.png"
                alt="Elektronik"
                className="w-12 h-12 mx-auto rounded-full object-cover"
              />

              <IonText className="text-sm">Elektronik</IonText>
            </IonCol>

            <IonCol
              onClick={() => history.push("/kecantikan")}
              className="cursor-pointer"
            >
              <img
                src="/images/beauty.png"
                alt="Kecantikan"
                className="w-12 h-12 mx-auto rounded-full object-cover"
              />

              <IonText className="text-sm">Kecantikan</IonText>
            </IonCol>

            <IonCol
              onClick={() => history.push("/otomotif")}
              className="cursor-pointer"
            >
              <img
                src="/images/helm.png"
                alt="Otomotif"
                className="w-12 h-12 mx-auto rounded-full object-cover"
              />

              <IonText className="text-sm">Otomotif</IonText>
            </IonCol>

            <IonCol
              onClick={() => history.push("/jam")}
              className="cursor-pointer"
            >
              <img
                src="/images/jam.png"
                alt="Jam Tangan"
                className="w-12 h-12 mx-auto rounded-full object-cover"
              />

              <IonText className="text-sm">Jam tangan</IonText>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* FLASH SALE */}
        <IonGrid>
          <IonRow className="px-4 pt-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <IonText className="text-2xl font-bold">Flash Sale</IonText>

              <IonText className="text-orange-400 text-xl font-bold">
                02:45:30
              </IonText>
            </div>

            <IonText
              className="font-bold cursor-pointer"
              onClick={() => history.push ("/flashsale")}
            >
              Lihat semua
            </IonText>
          </IonRow>

          {/* PRODUK */}
          <IonRow className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 p-4">
            {products.map((product) => (
              <IonCol
                key={product.id}
                onClick={() => history.push(`/product/${product.id}`)}
                className="cursor-pointer"
              >
                <IonCard className="rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-contain bg-white"
                  />

                  <div className="p-3">
                    <IonText className="font-bold text-black">
                      {product.name}
                    </IonText>

                    <IonCardSubtitle className="font-bold text-black mt-1">
                      {product.price}
                    </IonCardSubtitle>
                  </div>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
