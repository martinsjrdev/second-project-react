import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import UsersImage from "../../assets/users.png";
import { Label, Span } from "../../components/Several";
import { Button } from "../../components/Button";
import { supabase } from "../../services/superbase";

function Home() {
  const navigate = useNavigate();
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function registerNewUser(e) {
    e.preventDefault();
    try {
      const { error } = await supabase
        .from("users") // Nome da tabela que você criou
        .insert([
          {
            name: inputName.current.value,
            age: parseInt(inputAge.current.value), // O parseInt garante que o texto do input vire número (integer)
            email: inputEmail.current.value,
          },
        ]);

      if (error) {
        console.error("Erro do Supabase:", error.message);
        alert("Erro ao cadastrar!");
        return; // Para a execução se der erro
      }

      alert("Usuário salvo no banco com sucesso!");
      inputName.current.value = "";
      inputAge.current.value = "";
      inputEmail.current.value = "";
    } catch (err) {
      console.error("Erro na requisição:", err);
    }
  }

  return (
    <div className="bg-[#181f36] flex flex-col justify-evenly items-center min-h-screen w-screen] p-5">
      <div className="bg-linear-to-r from-[#fe7e5d] to-[#7f3841] h-[30vh] w-[90vw] rounded-4xl flex justify-center items-center max-w-[800px]">
        <img
          src={UsersImage}
          alt="Imagem de Usuários"
          className="max-w-full max-h-full object-cover"
        />
      </div>
      <form className="flex flex-col items-center gap-5 max-w-[500px]">
        <h1 className="text-4xl text-white text-center font-bold not-italic mt-3">
          Cadastrar Usuário
        </h1>
        <div className="grid grid-cols-2 gap-5 m-3">
          <Label htmlFor="nome">
            Nome <Span>*</Span>
            <input
              type="text"
              placeholder="Nome do Usuário"
              ref={inputName}
              className="py-[12px] px-[20px] my-1 text-black bg-white w-full p-3 rounded-2xl border border-[#d2dae2] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder:text-gray-400"
            />
          </Label>
          <Label htmlFor="idade">
            Idade: <Span>*</Span>
            <input
              type="number"
              placeholder="Idade do Usuário"
              ref={inputAge}
              className="py-[12px] px-[20px] my-1 text-black bg-white w-full p-3 rounded-2xl border border-[#d2dae2] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder:text-gray-400"
            />
          </Label>
          <div className="col-span-2 justify-self-center w-full">
            <Label htmlFor="email">
              Email <Span>*</Span>
              <input
                type="email"
                placeholder="Email do Usuário"
                ref={inputEmail}
                className="py-[12px] px-[20px] my-1 text-black bg-white w-full p-3 rounded-2xl border border-[#d2dae2] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors placeholder:text-gray-400"
              />
            </Label>
          </div>
        </div>
        <Button type="button" onClick={registerNewUser}>
          Cadastrar Usuário
        </Button>
      </form>
      <button
        type="button"
        onClick={() => navigate("/lista-de-usuarios")}
        className="bg-transparent border-gray-300 border text-white text-base font-semibold px-4 py-2 my-4 rounded-full cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95"
      >
        Lista de Usuários
      </button>
    </div>
  );
}

export default Home;
