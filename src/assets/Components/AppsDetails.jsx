import React from "react";
import { useLoaderData, useParams } from "react-router";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const AppsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();

  const singleApp = data.find((app) => app.id === parseInt(id));

  if (!singleApp) {
    return <h2 className="text-center mt-10 text-red-500">App not found!</h2>;
  }

  return (
    <div className="w-11/12 mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">{singleApp.title}</h1>
      <img
        src={singleApp.image}
        alt={singleApp.title}
        className="w-48 h-48 object-contain mb-6"
      />
      <p className="text-gray-700 mb-4">{singleApp.description}</p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Ratings</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={singleApp.ratings}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="count" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AppsDetails;
