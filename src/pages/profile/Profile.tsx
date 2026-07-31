import {
  IonButton,
  IonContent,
  IonIcon,
  IonPage,
  IonText,
  IonToolbar,
} from "@ionic/react";
import { useHistory } from "react-router";
import { menu } from "../../data/menu";

const Profile: React.FC = () => {
  const history = useHistory();
  return (
    <IonPage>
      <IonContent className="ion-card">
        <div className="profile-container h-48 px-5 flex">
          <img src="/images/profile.jpg" className="profile-img" />
          <div className="profile-info">
            <h2>Tri Kurnia Putra</h2>
            <p>putraaa.bungsu211@gmail.com</p>
            <IonText
              className="text-white cursor-pointer"
              onClick={() => history.push("/editprofile")}
            >
              Edit Profile
            </IonText>
          </div>
        </div>

        <IonToolbar className="bg-white rounded-t-4xl">
          <div className="grid grid-cols-4 text-center">
            {menu.map((item) => (
              <div key={item.title} className="cursor-pointer">
                <IonButton
                  fill="clear"
                  onClick={() => history.push(item.route)}
                >
                  <IonIcon icon={item.icon} className="text-4xl text-black" />
                </IonButton>

                <IonText>{item.title}</IonText>
              </div>
            ))}
          </div>
        </IonToolbar>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
