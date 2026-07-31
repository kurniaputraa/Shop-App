import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonText,
  IonCheckbox,
  IonCard,
} from "@ionic/react";

import { chatbubbleEllipsesOutline } from "ionicons/icons";

import { useEffect, useState } from "react";

import { useHistory } from "react-router-dom";

const Keranjang: React.FC = () => {
  const history = useHistory();

  const [cart, setCart] = useState<any[]>([]);

  // AMBIL DATA CART
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");

    // tambah qty default
    const cartWithQty = savedCart.map((item: any) => ({
      ...item,
      qty: item.qty || 1,
    }));

    setCart(cartWithQty);
  }, []);

  // TAMBAH QTY
  const increaseQty = (index: number) => {
    const updatedCart = [...cart];

    updatedCart[index].qty += 1;

    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // KURANG QTY
  const decreaseQty = (index: number) => {
    const updatedCart = [...cart];

    if (updatedCart[index].qty > 1) {
      updatedCart[index].qty -= 1;
    }

    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // TOTAL
  const total = cart.reduce(
    (acc, item) => acc + Number(item.price.replace(/[^0-9]/g, "")) * item.qty,
    0,
  );

  return (
    <IonPage>
      {/* HEADER */}
      <IonHeader>
        <IonToolbar>
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center">
              <IonButtons slot="start">
                <IonBackButton defaultHref="/tab1" />
              </IonButtons>

              <IonTitle className="font-bold text-black">Keranjang</IonTitle>
            </div>

            <div className="flex items-center gap-3">
              <IonText className="text-gray-500 cursor-pointer">Edit</IonText>

              <IonButton fill="clear" onClick={() => history.push("/pesan")}>
                <IonIcon
                  icon={chatbubbleEllipsesOutline}
                  className="text-2xl text-black"
                />
              </IonButton>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      {/* CONTENT */}
      <IonContent fullscreen className="bg-white">
        <div className="p-4">
          {/* PILIH SEMUA */}
          <div className="flex items-center gap-2 border-b pb-4">
            <IonCheckbox checked />

            <IonText className="text-black">Pilih semua</IonText>
          </div>

          {/* PRODUK */}
          {cart.map((item, index) => (
            <IonCard key={index} className="rounded-2xl shadow-md p-3 mt-5">
              <div className="flex items-center gap-3">
                <IonCheckbox checked />

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl border"
                />

                {/* INFO */}
                <div className="flex-1">
                  <IonText className="font-bold text-black block">
                    {item.name}
                  </IonText>

                  <IonText className="text-gray-500 text-sm block">
                    Ready Stock
                  </IonText>

                  <IonText className="font-bold text-black block mt-2">
                    {item.price}
                  </IonText>
                </div>

                {/* QTY */}
                <div className="flex items-center font-bold">
                  <button
                    onClick={() => decreaseQty(index)}
                    className="px-3 py-1 bg-gray-100 rounded-l-lg"
                  >
                    -
                  </button>

                  <span className="px-4">{item.qty}</span>

                  <button
                    onClick={() => increaseQty(index)}
                    className="px-3 py-1 bg-gray-100 rounded-r-lg"
                  >
                    +
                  </button>
                </div>
              </div>
            </IonCard>
          ))}

          {/* ONGKIR */}
          <div className="border-t mt-8 pt-5">
            <div className="flex justify-between">
              <IonText className="font-bold text-black">Ongkir</IonText>

              <IonText className="text-black">Rp.20.000</IonText>
            </div>

            <IonText className="text-green-600 text-sm block mt-2">
              Gratis ongkir min. belanja Rp. 500.000
            </IonText>
          </div>

          {/* TOTAL */}
          <div className="flex justify-between mt-5">
            <IonText className="font-bold text-black">
              Total ({cart.length} Produk)
            </IonText>

            <IonText className="font-bold text-black">
              Rp.{total.toLocaleString("id-ID")}
            </IonText>
          </div>

          {/* BUTTON */}
          <IonButton expand="block" className="mt-6">
            Checkout
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Keranjang;
