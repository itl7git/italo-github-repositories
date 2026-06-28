import {
  TableActionButton,
  TableActions,
  TableBadge,
  TableContainer,
  TableDescription,
  TableLanguage,
  TableMain,
  TableMeta,
  TableRow,
  TableTitle,
  TableTitleGroup,
} from "./styles";

export function Table({ children }) {
  return <TableContainer>{children}</TableContainer>;
}

Table.Row = TableRow;
Table.Main = TableMain;
Table.TitleGroup = TableTitleGroup;
Table.Title = TableTitle;
Table.Badge = TableBadge;
Table.Description = TableDescription;
Table.Meta = TableMeta;
Table.Language = TableLanguage;
Table.Actions = TableActions;
Table.ActionButton = TableActionButton;
