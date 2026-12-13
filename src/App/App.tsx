import { Redirect, Route, Routes } from "~/libs/router/router";
import { observer } from "~/libs/state/state";

import { Account } from "./Account/Account";
import { Analytics } from "./Analytics/Analytics";
import { AnalyticsLink } from "./AnalyticsLink/AnalyticsLink";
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
    analyticsRoute,
    eyebrow,
    sign,
    tagline,
    taglineAccent,
  } = usePresenter();

  return (
    <main className={className}>
      <div className={styles.toolbar}>
        <AnalyticsLink />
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
        <Route path={analyticsRoute} element={<Analytics />} />
        <Route path="*" element={<Redirect to={homePath} />} />
      </Routes>
      <Toaster />
    </main>
  );
});
