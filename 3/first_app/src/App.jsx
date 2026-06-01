
import { useEffect,useState } from "react";
import CourseCard from "./components/coursecard";


function App() {
  // const courses = [
  //   {
  //     id: 1,
  //     img: "c.png",
  //     title: "c++ full stack development",
  //     desc: "c++ most tranding language in 2026",
  //     duraction: "5 month",
  //     mode: "online",
  //   },
  //   {
  //     id: 2,
  //     img: "java.png",
  //     title: "java full stack development",
  //     desc: "java most tranding language in 2026",
  //     duraction: "5 month",
  //     mode: "online",
  //   },
  //   {
  //     id: 3,
  //     img: "python.png",
  //     title: "python full stack development",
  //     desc: "python most tranding language in 2026",
  //     duraction: "5 month",
  //     mode: "online",
  //   },

  //   {
  //     id: 4,
  //     img: "js.png",
  //     title: "js full stack development",
  //     desc: "js most tranding language in 2026",
  //     duraction: "2 month",
  //     mode: "online",
  //   },

  //   {
  //     id: 5,
  //     img: "c.png",
  //     title: "c++ full stack development",
  //     desc: "c++ most tranding language in 2026",
  //     duraction: "5 month",
  //     mode: "online",
  //   },
  // ];


  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then((d)=> setCourses(d))
      .catch((e) => console.log(e));
  }, []);


  return (
    <div>
      <h1>Courses</h1>

      <div className="courses-cards">
        {courses.map((cours) => (
          <CourseCard key={cours.id} course={cours} />
        ))}

        {/* <CourseCard course={course[0]} />

        <CourseCard course={course[1]} />
        <CourseCard course={course[2]} />
        <CourseCard course={course[3]} />

        <CourseCard course={course[4]} /> */}
        {/* <CourseCard
          img="python.png"
          title="python full stack development"
          desc="python most tranding language in 2026"
          duraction="8 month"
          mode="online"
        />
        <CourseCard
          img="java.png"
          title="java full stack development"
          desc="java most tranding language in 2026"
          duraction="8 month"
          mode="offline"
        />
        <CourseCard
          img="js.png"
          title="js full stack development"
          desc="js most tranding language in 2026"
          duraction="1 month"
          mode="online"
        /> */}
      </div>
    </div>
  );
}

export default App;

// function Apps() {
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((r) => r.json())
//       .then((d) => console.log(d))
//       .catch((e) => console.log(e));
//   }, []);

//   // return <UseEff />;
//   return (
//     <div className="">
//       <h1>Hello</h1>
//       <h2>Hello</h2>
//     </div>
//   );
// }

// export default Apps;
