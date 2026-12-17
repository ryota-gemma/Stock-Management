export function PlaceNameInput({ place, setPlace }) {
  return (
    <>
      <p>
        {"保管場所："}
        <span>
          <select
            placeholder="保管場所を選択"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          >
            <option value="選択してください">選択してください</option>
            <option value="shelf">食品棚</option>
            <option value="refrigerator">冷蔵庫</option>
          </select>
        </span>
      </p>
    </>
  );
}
