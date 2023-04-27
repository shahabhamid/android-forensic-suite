import { observer } from "mobx-react-lite";
import type { NextPage } from "next";
import Head from "next/head";
import Image from 'next/image';
import Link from "next/link";
import { useState } from "react";
import styles from "../styles/timeline.module.css";

import antennaIcon from "../assets/icons/antenna-icon.svg";
import buildIcon from "../assets/icons/build-icon.svg";
import taskIcon from "../assets/icons/task-icon.svg";
import touchIcon from "../assets/icons/touch-icon.svg";

const Home : NextPage = () => {
    const [file, setFile] = useState<any>(null);
    const [already, setAlready] = useState<boolean>(false);

    const handleFileChange = (e:any) => {
        if(e.target.files.length < 1)
            return
        
        if (e.target.files.length > 1) {
            const file = e.target.files[0];

            if (['image/png', 'image/jpg', 'image/jpeg'].includes(file.type)) {
                setFile(e.target.files[0].name);
            }else {
                alert('image extension is not valid');
            }
        }
    };

    return (
        <div style={{ height: "100%", padding: "0 16px", overflow: "auto" }}>
            <Head>
                <title className="text-red-500">Android Forensic Suite</title>
            </Head>

            <div>
                <div className={`${styles.top} pt-4`}>
                    <div className={styles.stepperWrapper}>
                        <div className={`${styles.stepperItem}  ${styles.active} `}>
                            <div className={`${styles.stepCounter} ${styles.stepperActive}`}>
                                <Image
                                    priority
                                    src={antennaIcon}
                                    alt="Step 1"
                                />
                            </div>

                            <div className={styles.stepperTextActive} style={{ color: '#DA5277' }}>Connect & Extract</div>
                        </div>

                        <div className={`${styles.stepperItem} ${styles.active}`}>
                            <div className={`${styles.stepCounter} `}>
                                <Image
                                    priority
                                    src={touchIcon}
                                    alt="Step 1"
                                />
                            </div>

                            <div style={{ color: '#DA5277' }} className={styles.stepperText}>Select Image</div>
                        </div>

                        <div className={`${styles.stepperItem} ${styles.active}`}>
                            <div className={styles.stepCounter}>
                                <Image
                                    priority
                                    src={taskIcon}
                                    alt="Step 1"
                                />
                            </div>

                            <div className={styles.stepperText} style={{ color: '#DA5277' }}>Validate</div>
                        </div>

                        <div className={`${styles.stepperItem} ${styles.active}`}>
                            <div className={styles.stepCounter}>
                                <Image
                                    priority
                                    src={buildIcon}
                                    alt="Step 1"
                                />
                            </div>

                            <div className={styles.stepperText} style={{ color: '#DA5277' }}>Tools</div>
                        </div>
                    </div>
                </div>

                <div style={{ maxWidth: '500px', margin: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', rowGap: '12px' }}>
                    <img src='/logo.png' alt="Hello" width={300} ></img>
                    
                    <div className={`${already ? 'disabled' : ''} `} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', rowGap: '8px' }}>
                        <h1 style={{ color: '#DA5277' }}>No Device is Connected</h1>
                        
                        <div className='fileUploader'>
                            <label htmlFor="inputTag" style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                                Select Output Path of Image
                                <input id="inputTag" style={{ display: 'none' }} onChange={handleFileChange} type="file" />
                            </label>
                            <span >{file}</span>
                        </div>

                        <button className='fileUploader' style={{ background: 'transparent', color: '#DA5277', borderColor: '#DA5277', fontWeight: 'bold' }}>Connect & Extract</button>
                    </div>

                    <label style={{ color: '#DA5277' }}>
                        <input
                            type="checkbox"
                            onChange={() => setAlready(!already)}
                        />
                        Already have Image?
                    </label>

                    <div className='d-flex con-end align-left'>
                        <Link href='/selectimage' style={{ textDecoration: 'none' }}>
                            <button style={{ outline: 'none', padding: '8px 15px', border: 'none', borderRadius: '4px', color: 'black', backgroundColor: '#DA5277', borderColor: 'black', fontWeight: 'bold', cursor: 'pointer' }}>
                                Next
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default observer(Home);
