const Users = ({ name, age = 0, isMarried }) => {
  //   if (isMarried === true) {
  //     return (
  //       <h1>
  //         Hello {name} age: {age}
  //       </h1>
  //     );
  //   }
  //   return (
  //     <h1>
  //       Hello {name} age {age} unmarried
  //     </h1>
  //   );
  return isMarried && true ? (
    <h1>
      {name} age: {age}
    </h1>
  ) : (
    <h1>Not adult</h1>
  );
};

export default Users;
