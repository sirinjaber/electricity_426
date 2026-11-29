export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">About ElectriCity</h1>
      <h2 className="mt-6 text-xl font-bold">The problem</h2>
      <p className="mt-2">
        In Lebanon the electricity from EDL is cut for many hours every day, so most families
        subscribe to a private generator. The price of this subscription is different from one
        area to another and it is hard to know if the price is fair.
      </p>
      <h2 className="mt-6 text-xl font-bold">Our goal</h2>
      <p className="mt-2">
        ElectriCity puts the information in one place. The user can compare providers, see their
        plans and reviews, and estimate how much the electricity will cost every month.
      </p>
      <h2 className="mt-6 text-xl font-bold">How to use the site</h2>
      <ul className="mt-2 list-disc pl-6">
        <li>Choose your area on the home page.</li>
        <li>Compare the providers and open the one you like.</li>
        <li>Use the calculator to estimate your bill.</li>
      </ul>
      <p className="mt-6 text-gray-600">This website was made as a ReactJS project for a web development course.</p>
    </div>
  )
}
