const Wrapper = ({
  // eslint-disable-next-line no-unused-vars
  as: Tag = "div",
  className = "",
  children,
  ...props
}) => {
  return (
    <Tag
      className={`w-full max-w-[1440px] mx-auto px-4 xl:px-0 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Wrapper;
