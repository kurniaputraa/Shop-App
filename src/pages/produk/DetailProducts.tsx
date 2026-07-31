import {
  IonPage,
  IonContent,
  IonText,
  IonButton,
  IonHeader,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonTitle,
} from "@ionic/react";
import { useParams } from "react-router-dom";
import products from "../../data/products";

import { useHistory } from "react-router-dom";

const DetailProducts: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const product = products.find((item) => item.id === Number(id));
  if (!products) {
    return (
      <IonPage>
        <IonContent>
          <div className="p-5">
            <IonText>Produk Tidak di Temukan</IonText>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/beranda" />
          </IonButtons>
          <IonTitle className="font-bold text-black">Detail</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <img
          src={product?.image}
          alt={product?.name}
          className="w-full h-70 object-contain bg-white"
        />
        <div className="p-5">
          <IonText className="text-3xl font-bold text-black block">
            {product?.name}
          </IonText>
          <IonText className="text-2xl text-purple-600 font-bold block mt-3">
            {product?.price}
          </IonText>
          <IonText className="text-gray-600 block mt-3">
            {product?.description}
          </IonText>
          <IonButton
            className="mt-10"
            expand="block"
            onClick={() => {
              if (!product) return;

              const existingCart = JSON.parse(
                localStorage.getItem("cart") || "[]",
              );

              const existingProduct = existingCart.find(
                (item: any) => item.id === product.id,
              );

              if (existingProduct) {
                existingProduct.qty += 1;
              } else {
                existingCart.push({
                  ...product,
                  qty: 1,
                });
              }

              localStorage.setItem("cart", JSON.stringify(existingCart));

              history.push("/keranjang");
            }}
          >
            Tambah ke Keranjang
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default DetailProducts;
