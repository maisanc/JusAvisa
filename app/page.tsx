import { BiCheckbox, BiCheckboxChecked } from "react-icons/bi";
import TopPage from "./components/TopPage";
import SecondPage from "./components/SecondPage";
import ThirdPage from "./components/ThirdPage";
import FourthPage from "./components/FourthPage";
import FifthPage from "./components/FifthPage";
import SixthPage from "./components/SixthPage";
import SeventhPage from "./components/SeventhPage";

export default function Home() {
  return (
    <section className="space-y-10">
      <TopPage />
      <SecondPage />
      <ThirdPage />
      <FourthPage />
      <FifthPage />
      <SixthPage />
      <SeventhPage />
    </section>
  );
}
