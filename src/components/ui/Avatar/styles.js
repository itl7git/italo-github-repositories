import styled from "styled-components";

export const AvatarImage = styled.img`
  width: ${(props) => props.$size};
  height: ${(props) => props.$size};
  border: 2px solid ${(props) => props.theme["green-300"]};
  border-radius: 50%;
  object-fit: cover;
  background: ${(props) => props.theme["gray-900"]};
`;
