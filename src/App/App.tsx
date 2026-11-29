import { observer } from "mobx-react-lite";
import { Navigate, Route, Routes } from "react-router";

import { Account } from "./Account/Account";
import { Favorites } from "./Favorites/Favorites";
import { LanguageSwitch } from "./LanguageSwitch/LanguageSwitch";
import { Login } from "./Login/Login";
import { usePresenter } from "./logic/usePresenter";
import { Results } from "./Results/Results";
import { SearchBar } from "./SearchBar/SearchBar";
import { Toaster } from "./Toaster/Toaster";
import { WarmUp } from "./WarmUp/WarmUp";

import styles from "./App.module.css";

export const App = observer(() => {
  const {
    className,
    homePath,
    loginPath,
    eyebrow,
    sign,
    tagline,
    taglineAccent,
  } = usePresenter();

  return (
    <main className={className}>
      <div className={styles.toolbar}>
        <Favorites />
        <Account />
        <LanguageSwitch />
      </div>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.sign}>{sign}</h1>
        <p className={styles.tagline}>
          {tagline} <span className={styles.accent}>{taglineAccent}</span>
        </p>
      </header>
      <WarmUp />
      <Routes>
        <Route
          path={homePath}
          element={
            <>
              <SearchBar />
              <Results />
            </>
          }
        />
        <Route path={loginPath} element={<Login />} />
        <Route path="*" element={<Navigate to={homePath} replace />} />
      </Routes>
      <Toaster />
    </main>
  );
});
