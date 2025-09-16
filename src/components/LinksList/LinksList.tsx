import { FC } from "react";
import Typography from "../ui/Typography";
import {
  StyledLinksList,
  StyledLinksListItem,
  StyledLinksListList,
} from "./styled";

interface ILinksListProps {
  title: string;
  list: string[];
}

const LinksList: FC<ILinksListProps> = ({ title, list }) => (
  <StyledLinksList>
    <Typography $variant="text1">{title}</Typography>
    <StyledLinksListList>
      {!list?.length && (
        <Typography $variant="h3" $color="gray_100" $fontWeight={400}>
          Список пуст
        </Typography>
      )}
      {list?.map((link, index) => (
        <StyledLinksListItem key={link}>
          <a href={link} target="_blank" rel="noreferrer">
            {index + 1} - {link}
          </a>
        </StyledLinksListItem>
      ))}
    </StyledLinksListList>
  </StyledLinksList>
);

export default LinksList;
