import { Button, Heading } from "@chakra-ui/react";

export function SortProduct({ sortByDeadline, onButtonSort }) {
  return (
    <div className="sort__product">
      <Heading as="h3" className="sort__header">
        並び替え
      </Heading>
      <div className="sort__content">
        <Button type="button" className="sort__button" onClick={onButtonSort}>
          {sortByDeadline ? "並び替え解除" : "賞味期限が近い順"}
        </Button>
      </div>
    </div>
  );
}
