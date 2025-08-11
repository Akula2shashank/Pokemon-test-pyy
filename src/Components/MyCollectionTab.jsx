import React from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const MyCollectionTab = ({ collection, setCollection }) => {
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(collection);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setCollection(items);
  };

  return (
    <div className="collection-tab-container">
      <h2 className="collection-heading">My Pokémon Collection</h2>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="collection">
          {(provided) => (
            <ul
              className="collection-list"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {collection.map((poke, index) => (
                <Draggable key={poke.name} draggableId={poke.name} index={index}>
                  {(provided) => (
                    <li
                      className="collection-item"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <div className="collection-info">
                        <img
                          className="collection-img"
                          src={`https://img.pokemondb.net/sprites/home/normal/${poke.name}.png`}
                          alt={poke.name}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://via.placeholder.com/50";
                          }}
                        />
                        <span className="collection-name">
                          {poke.name.charAt(0).toUpperCase() + poke.name.slice(1)}
                        </span>
                      </div>
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default MyCollectionTab;
