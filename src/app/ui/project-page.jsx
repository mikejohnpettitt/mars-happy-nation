import TextBox from "./text-box"
import Logo from "./logo"
import Navbar from "./navbar"
import Image from "next/image"
import SkillTag from "./skill-tag"
import Link from "next/link"
import Carousel from "./carousel"
import InfoBoxContainer from "./info-box-container"
import InfoBox from "./info-box"
import styles from "@/app/ui/text-layout.module.scss";

export default function ProjectPage({title, subtitle, description, url, heroImage, images}) {
    return(
        <>
        <Navbar></Navbar>
        <div className="container">
        <h1>{title}</h1>
        <TextBox>
            <div className={styles.heroImageContainer}>
            <Image className={styles.heroImage} src={heroImage.url} alt={heroImage.description} width="1160" height="320"/>
                <div className={styles.logoOverlay}>
                <Logo size="small" type="planet-m"></Logo>
                </div>
          </div>
            <div className={styles.columns}>
                <h3 className="d-flex">
                    <Logo size="tiny" type="planet-only" />
                    {subtitle}
                </h3>
                <Link href={url}>
                <SkillTag category={"orange"} label={"visit project>"}></SkillTag>
                </Link>
            </div>
            <div>
                <p>
                    {description}
                </p>
            </div>
            <div>
                <Carousel images={images}></Carousel>
            </div>
            <div>
                <InfoBoxContainer>
                    <InfoBox 
                    title={"skills"}
                    description={"This project used..."}
                    >
                        <div>This is the children</div>
                    </InfoBox>
                </InfoBoxContainer>
            </div>
        </TextBox>
        </div>
        </>
    )
}