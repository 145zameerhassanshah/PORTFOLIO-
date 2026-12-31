import {
  FiActivity,
  FiFileText,
  FiLayers,
  FiGlobe,
  FiHeart,
  FiAward,
  FiBarChart2,
  FiTruck,
  FiCreditCard,
  FiCalendar,
  FiTool,
  FiMonitor,
} from "react-icons/fi";
const symbols = [
  FiActivity,
  FiFileText,
  FiLayers,
  FiGlobe,
  FiHeart,
  FiAward,
  FiBarChart2,
  FiTruck,
  FiCreditCard,
  FiCalendar,
  FiTool,
  FiMonitor,
];
export default function Artwork({ id }) {
  const Icon = symbols[id] || FiMonitor;
  return (
    <div aria-hidden="true" className={"art tone" + (id % 3)}>
      <div>
        <Icon />
      </div>
    </div>
  );
}
