import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import UsersImage from "../../assets/users.png";
import TrashIcon from "../../assets/trash.svg";
import { useEffect, useState } from "react";
import { supabase } from "../../services/superbase";
import { CardUsers } from "../../components/Several";

export default function UserList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function SearchUsers() {
      const { data, error } = await supabase.from("users").select("*");
      console.log(data);
      setUsers(data);

      if (error) {
        console.log("Opa, deu erro:", error);
      }
    }
    SearchUsers();
  }, []);

  async function deleteUser(id, name) {
    // 2. Criamos a janela de confirmação nativa do navegador
    const confirmacao = window.confirm(
      `Tem a certeza que deseja eliminar o utilizador ${name}?`,
    );

    // Se o utilizador clicar em "Cancelar", a variável 'confirmacao' será falsa.
    // O 'return' faz a função parar imediatamente aqui, não apagando nada.
    if (!confirmacao) {
      return;
    }

    // Se clicou em "OK", o código continua e elimina no Supabase
    const { error } = await supabase.from("users").delete().eq("id", id);

    if (error) {
      console.error("Erro ao eliminar:", error);
      alert("Erro ao eliminar o utilizador. Tente novamente.");
      return;
    }

    // Atualiza o ecrã removendo o utilizador da lista visual
    const novaListaDeUsuarios = users.filter((user) => user.id !== id);
    setUsers(novaListaDeUsuarios);
  }
  return (
    <div className="bg-[#181f36] flex flex-col justify-evenly items-center min-h-screen w-screen p-5">
      <div className="bg-linear-to-r from-[#fe7e5d] to-[#7f3841] h-[30vh] w-[90vw] rounded-4xl flex justify-center items-center max-w-[800px]">
        <img
          src={UsersImage}
          alt="Imagem de Usuários"
          className="max-w-full max-h-full object-cover"
        />
      </div>
      <h1 className=" my-4 text-4xl text-white text-center font-bold not-italic">
        Lista de Usuários
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-7xl mb-8">
        {users.map((user) => (
          <CardUsers key={user.id}>
            <img
              src={`https://robohash.org/${user.id}?set=set1&size=150x150`}
              alt="Avatar do usuário"
              className="w-[80px] h-[80px] rounded-full bg-slate-200 border-2 border-[#fe7e5d] object-cover"
            />
            <div className="flex-1">
              <h3 className="text-[18px] text-white font-bold not-italic">
                {user.name}
              </h3>
              <p className="text-[14px] text-white font-medium not-italic">{`${user.age} anos`}</p>
              <p className="text-[14px] text-white font-medium not-italic">
                {user.email}
              </p>
            </div>
            <img
              src={TrashIcon}
              alt="Lixeira"
              className="w-[20px] object-cover cursor-pointer hover:scale-110 transition-transform"
              onClick={() => deleteUser(user.id, user.name)}
            />
          </CardUsers>
        ))}
      </div>
      <Button type="button" onClick={() => navigate("/")}>
        Voltar
      </Button>
    </div>
  );
}
