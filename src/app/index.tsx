import { useState } from 'react';
import { Button, ScrollView, Text, TextInput } from 'react-native';

const App = () => {
  const [mostrar, setMostrar] = useState(false);
  const [texto, setTexto] = useState('');
  const [tareas, setTareas] = useState(['Hacer tarea']);

 const eliminar = (indice: number) => {
  if (window.confirm('Esta seguro que desea eliminar la tarea ?')) {
    setTareas(tareas.filter((_, i) => i !== indice));
  }
};

  return (
    <ScrollView
      contentContainerStyle={{
        paddingTop: 50,
        alignItems: 'center',
      }}
    >

      <Text style={{ fontSize: 30 }}>
        Lista de tareas
      </Text>

      <Button
        title="Nueva tarea"
        onPress={() => setMostrar(true)}
      />

      {mostrar && (
        <>
          <TextInput
            placeholder="Escriba una tarea"
            value={texto}
            onChangeText={setTexto}
            style={{
              borderWidth: 1,
              padding: 10,
              margin: 10,
              width: 250,
            }}
          />

          <Button
            title="Guardar"
            onPress={() => {
              setTareas([...tareas, texto]);
              setMostrar(false);
              setTexto('');
            }}
          />
        </>
      )}

      {tareas.map((tarea, indice) => (
        <>
          <Text style={{ fontSize: 20, margin: 10 }}>
            {tarea}
          </Text>

          <Button
            title="Eliminar"
            onPress={() => eliminar(indice)}
          />
        </>
      ))}

    </ScrollView>
  );
};

export default App;