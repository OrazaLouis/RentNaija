import { useEffect, useState } from "react";
import SiteNavigation from "./site-navigation.jsx";
import { ARTISAN_SERVICES } from "../data/artisan-services.js";
import { getArtisanProfiles } from "../data/artisan-profiles.js";

function Artisans() {
  const [profiles, setProfiles] = useState([]);
  const [profilesError, setProfilesError] = useState("");

  useEffect(() => {
    function loadProfiles() {
      try {
        setProfiles(getArtisanProfiles());
        setProfilesError("");
      } catch (error) {
        setProfilesError(
          error instanceof Error
            ? error.message
            : "Saved artisan profiles could not be loaded."
        );
      }
    }

    loadProfiles();
    window.addEventListener("storage", loadProfiles);
    window.addEventListener("artisan-profiles-updated", loadProfiles);
    return () => {
      window.removeEventListener("storage", loadProfiles);
      window.removeEventListener("artisan-profiles-updated", loadProfiles);
    };
  }, []);

  return (
    <>
      <SiteNavigation />

      <header className="artisan-hero">
        <div className="artisan-hero-content">
          <p className="artisan-eyebrow">Skilled help for home and work</p>
          <h1>Find the right artisan for the job</h1>
          <p>
            Explore trades and services for repairs, construction, home care, and
            everyday projects across Nigeria.
          </p>
          <a className="artisan-primary-link" href="#artisan-services">
            Browse by trade
          </a>
        </div>
      </header>

      <main>
        <section className="artisan-services" id="artisan-services" aria-labelledby="artisan-services-heading">
          <div className="artisan-section-heading">
            <p className="artisan-eyebrow">Artisan directory</p>
            <h2 id="artisan-services-heading">Browse by trade</h2>
            <p>
              Find registered professionals and their contact details by trade.
            </p>
          </div>

          {profilesError ? (
            <p className="artisan-directory-notice" role="alert">{profilesError}</p>
          ) : profiles.length === 0 ? (
            <div className="artisan-directory-notice">
              No artisans have registered yet. Register to be the first professional
              listed here.
            </div>
          ) : (
            <div className="artisan-trade-list">
              {ARTISAN_SERVICES.map((service) => {
                const tradeProfiles = profiles.filter(
                  (profile) => profile.trade === service.name
                );

                if (tradeProfiles.length === 0) {
                  return null;
                }

                return (
                  <section className="artisan-trade-section" key={service.name}>
                    <h3>{service.name}</h3>
                    <div className="artisan-service-grid">
                      {tradeProfiles.map((profile) => {
                        const location = [profile.town, profile.lga, profile.state]
                          .filter(Boolean)
                          .join(", ");

                        return (
                          <article className="artisan-service-card artisan-profile-card" key={profile.id}>
                            {profile.photo && (
                              <img
                                className="artisan-profile-photo"
                                src={profile.photo}
                                alt={`${profile.name}'s profile`}
                                loading="lazy"
                              />
                            )}
                            <h4>{profile.name}</h4>
                            {profile.description && <p>{profile.description}</p>}
                            {location && <p>{location}</p>}
                            {profile.phone && (
                              <p>
                                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                              </p>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </section>

        <section className="artisan-join">
          <div>
            <p className="artisan-eyebrow">Are you a skilled professional?</p>
            <h2>Join the RentNaija artisan community</h2>
            <p>
              Create an Artisan / Service Provider account and add your trade and
              professional details to the directory.
            </p>
          </div>
          <a className="artisan-primary-link" href="./create-account.html?role=artisan">
            Register as an artisan
          </a>
        </section>
      </main>
    </>
  );
}

export default Artisans;
