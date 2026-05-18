import axios from "axios";

function Recommendation({ employee }) {

  const getAI = async () => {

    const res = await axios.post(
      "http://localhost:5000/api/ai/recommend",
      employee
    );

    console.log(res.data);

    alert(
      res.data.choices[0].message.content
    );
  };

  return (
    <button onClick={getAI}>
      Get AI Recommendation
    </button>
  );
}

export default Recommendation;