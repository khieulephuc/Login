import React from "react";

export default function Login() {
    return(
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" class="mx-auto h-10 w-auto" />
      <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-950">Mời bạn đăng nhập tài khoản</h2>
  </div>
  <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form action="#" method="POST" className="space-y-6">
      <div>
        <label for="email" className="block text-left text-sm/6 font-medium text-gray-900">Email hoặc tên đăng nhập</label>
        <div className="mt-2">
          <input id="email" type="email" name="email" required autocomplete="email" className="block w-full px-3 py-1.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-amber-400 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label for="password" className="block text-sm/6 font-medium text-gray-800">Mật khẩu</label>
          <div class="text-sm">
            <a href="#" className="font-semibold text-gray-950 hover:text-amber-400">Quên mật khẩu</a>
          </div>
        </div>
        <div class="mt-2">
          <input id="password" type="password" name="password" required autocomplete="current-password" className="block w-full px-3 py-1.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-amber-400 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <button type="submit" className="flex w-full justify-center rounded-md bg-green-700 px-3 py-1.5 text-sm/6 font-semibold text-lime-50 hover:bg-amber-400  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Đăng nhập</button>
      </div>
    </form>

    <p className="mt-10 text-center text-sm/6 text-gray-900">
      Bạn chưa có tài khoản?
      <a href="#" className="font-semibold text-gray-800 hover:text-amber-400">Đăng ký tài khoản</a>
    </p>
  </div>
</div>
    )
}