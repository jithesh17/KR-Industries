
import { useEffect, useState } from "react";
import { Folder, Users, HardHat, Award } from "lucide-react";
import Container from "../common/Container";

// Counter animation component
const Counter = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const intervalTime = 20;
    const steps = duration / intervalTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev + increment >= target) {
          clearInterval(timer);
          return target;
        }

        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [target]);

  return <>{Math.floor(count).toLocaleString("en-IN")}</>;
};

// Statistics data
const stats = [
  {
    id: 1,
    title: "Projects",
    number: 1850,
    icon: Folder,
    suffix: "+",
    description:
      "In 38 countries, we work as one global team to help clients.",
  },
  {
    id: 2,
    title: "Clients",
    number: 750,
    icon: Users,
    suffix: "+",
    description:
      "We have worked with 89% of the Global 500 companies.",
  },
  {
    id: 3,
    title: "Workers",
    number: 265,
    icon: HardHat,
    suffix: "+",
    description:
      "We started with a rebellious mindset and set ourselves the challenge.",
  },
  {
    id: 4,
    title: "Awards",
    number: 10,
    icon: Award,
    suffix: "",
    description:
      "We started with a rebellious mindset and set ourselves the challenge.",
  },
];

const StatsSection = () => {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.id} className="p-3 pl-3">
                {/* Icon and title */}
                <div className="flex items-center gap-2 text-[#946603]">
                  <Icon size={15} />

                  <span className="font-inter text-xs">
                    {item.title}
                  </span>
                </div>

                {/* Animated number */}
                <h2 className="mt-3 font-inter text-4xl font-bold text-gray-900">
                  <Counter target={item.number} />
                  {item.suffix}
                </h2>

                {/* Description */}
                <p className="mt-4 max-w-[230px] font-inter text-xs leading-relaxed text-gray-500">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>
      </Container>
    </section>
  );
};

export default StatsSection;
