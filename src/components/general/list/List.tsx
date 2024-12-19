import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

const List = ({ children }: Props) => <ul>{children}</ul>;
export default List;
