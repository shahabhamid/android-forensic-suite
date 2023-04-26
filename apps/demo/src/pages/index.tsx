import { observer } from "mobx-react-lite";
import type { NextPage } from "next";
import Head from "next/head";

const Home : NextPage = () => (
    <div style={{ height: "100%", padding: "0 16px", overflow: "auto" }}>
        <Head>
            <title>Android Forensic Suite</title>
        </Head>
        <div>
            This is the Home page
        </div>
    </div>
);

export default observer(Home);
