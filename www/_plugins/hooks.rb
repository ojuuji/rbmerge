# frozen_string_literal: true

Jekyll::Hooks.register :site, :after_init do
  system("bash ../script/build.sh") || abort("script build failed")
end
