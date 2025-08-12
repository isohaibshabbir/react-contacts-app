import { Link } from "react-router";

export default function CustomLink(props) {
    const { to, children } = props;

    return <Link style={{ fontSize: 'larger', backgroundColor: 'chocolate' }} to={to}>{children}</Link>

}